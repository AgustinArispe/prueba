"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"

export interface AutocompleteItem {
    id: string | number
    name: string
    [key: string]: any
}

interface UseAutocompleteProps<T extends AutocompleteItem> {
    items?: T[]
    searchFn?: (query: string) => Promise<T[]>
    onSelect?: (item: T) => void
    debounceMs?: number
    minQueryLength?: number
    showAllOnFocus?: boolean
}

export function useAutocomplete<T extends AutocompleteItem>({
                                                                items = [],
                                                                searchFn,
                                                                onSelect,
                                                                debounceMs = 300,
                                                                minQueryLength = 1,
                                                                showAllOnFocus = false,
                                                            }: UseAutocompleteProps<T>) {
    // State
    const [query, setQuery] = useState("")
    const [filteredItems, setFilteredItems] = useState<T[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showSuggestions, setShowSuggestions] = useState(false)
    const [selectedIndex, setSelectedIndex] = useState(-1)
    const [selectedItem, setSelectedItem] = useState<T | null>(null)

    // Refs
    const inputRef = useRef<HTMLInputElement>(null)
    const suggestionRefs = useRef<(HTMLDivElement | null)[]>([])
    const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null)
    const abortControllerRef = useRef<AbortController | null>(null)

    // Cache props in refs to avoid stale closures
    const searchFnRef = useRef(searchFn)
    const onSelectRef = useRef(onSelect)
    const itemsRef = useRef(items)
    const configRef = useRef({ debounceMs, minQueryLength, showAllOnFocus })

    useEffect(() => {
        searchFnRef.current = searchFn
        onSelectRef.current = onSelect
        itemsRef.current = items
        configRef.current = { debounceMs, minQueryLength, showAllOnFocus }
    }, [searchFn, onSelect, items, debounceMs, minQueryLength, showAllOnFocus])

    // Automatically scroll selected suggestion into view
    useEffect(() => {
        suggestionRefs.current[selectedIndex]?.scrollIntoView({
            block: "nearest",
            behavior: "smooth",
        })
    }, [selectedIndex])

    const clearTimers = () => {
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current)
            debounceTimeoutRef.current = null
        }
        if (abortControllerRef.current) {
            abortControllerRef.current.abort()
            abortControllerRef.current = null
        }
    }

    const updateFilteredItems = (items: T[], query: string) => {
        const lowerQuery = query.toLowerCase()
        const filtered = items.filter((item) =>
            item.name.toLowerCase().includes(lowerQuery),
        )
        setFilteredItems(filtered)
        setShowSuggestions(filtered.length > 0)
        setSelectedIndex(-1)

        const exactMatch = items.find(
            (item) => item.name.toLowerCase() === lowerQuery,
        )
        setSelectedItem(exactMatch || null)
    }

    useEffect(() => {
        const { debounceMs, minQueryLength, showAllOnFocus } = configRef.current
        const currentQuery = query.trim()
        const currentItems = itemsRef.current
        const useApi = !!searchFnRef.current

        clearTimers()

        // === REMOTE MODE ===
        if (useApi) {
            if (currentQuery.length < minQueryLength) {
                setFilteredItems([])
                setShowSuggestions(false)
                setSelectedItem(null)
                setIsLoading(false)
                setError(null)
                return
            }

            debounceTimeoutRef.current = setTimeout(async () => {
                try {
                    setIsLoading(true)
                    setError(null)

                    const controller = new AbortController()
                    abortControllerRef.current = controller
                    const result = await searchFnRef.current!(currentQuery)

                    if (!controller.signal.aborted) {
                        updateFilteredItems(result, currentQuery)
                    }
                } catch (err: any) {
                    if (!abortControllerRef.current?.signal.aborted) {
                        setError(err?.message || "Error during search")
                        setFilteredItems([])
                        setShowSuggestions(false)
                        setSelectedItem(null)
                    }
                } finally {
                    if (!abortControllerRef.current?.signal.aborted) {
                        setIsLoading(false)
                    }
                }
            }, debounceMs)
            return
        }

        // === LOCAL MODE ===
        setIsLoading(false)
        setError(null)

        if (currentQuery.length > 0) {
            updateFilteredItems(currentItems, currentQuery)
        } else {
            setFilteredItems(showAllOnFocus ? currentItems : [])
            setShowSuggestions(showAllOnFocus && currentItems.length > 0)
            setSelectedIndex(-1)
            setSelectedItem(null)
        }

        return clearTimers
    }, [query])

    // === Input Change Handler ===
    const handleInputChange = useCallback(
        (value: string) => {
            setQuery(value)
            if (value !== selectedItem?.name) {
                setSelectedItem(null)
            }
        },
        [selectedItem?.name],
    )

    // === Suggestion Click ===
    const handleSuggestionClick = useCallback((item: T) => {
        setQuery(item.name)
        setSelectedItem(item)
        setShowSuggestions(false)
        setSelectedIndex(-1)
        onSelectRef.current?.(item)
        inputRef.current?.focus()
    }, [])

    // === Keyboard Navigation ===
    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (!showSuggestions || filteredItems.length === 0) return

            switch (e.key) {
                case "ArrowDown":
                    e.preventDefault()
                    setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1))
                    break
                case "ArrowUp":
                    e.preventDefault()
                    setSelectedIndex((prev) => Math.max(prev - 1, -1))
                    break
                case "Enter":
                    e.preventDefault()
                    if (selectedIndex >= 0) {
                        handleSuggestionClick(filteredItems[selectedIndex])
                    }
                    break
                case "Escape":
                    setShowSuggestions(false)
                    setSelectedIndex(-1)
                    break
            }
        },
        [showSuggestions, filteredItems, selectedIndex, handleSuggestionClick],
    )

    // === Focus Behavior ===
    const handleInputFocus = useCallback(() => {
        const { showAllOnFocus } = configRef.current
        const useApi = !!searchFnRef.current
        const items = itemsRef.current

        if (!isLoading && !error) {
            if (showAllOnFocus && query.trim() === "" && !useApi) {
                setFilteredItems(items)
                setShowSuggestions(items.length > 0)
            } else if (filteredItems.length > 0) {
                setShowSuggestions(true)
            }
        }
    }, [isLoading, error, query, filteredItems.length])

    // === Blur Delay to Allow Click ===
    const handleInputBlur = useCallback(() => {
        setTimeout(() => {
            setShowSuggestions(false)
            setSelectedIndex(-1)
        }, 200)
    }, [])

    const reset = useCallback(() => {
        clearTimers()
        setQuery("")
        setFilteredItems([])
        setShowSuggestions(false)
        setSelectedIndex(-1)
        setSelectedItem(null)
        setError(null)
        setIsLoading(false)
    }, [])

    // Cleanup on unmount
    useEffect(() => {
        return () => clearTimers()
    }, [])

    return {
        query,
        filteredItems,
        isLoading,
        error,
        showSuggestions,
        selectedIndex,
        selectedItem,
        inputRef,
        suggestionRefs,
        handleInputChange,
        handleSuggestionClick,
        handleKeyDown,
        handleInputFocus,
        handleInputBlur,
        reset,
    }
}

