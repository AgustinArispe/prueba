"use client"

import { Input } from "@/components/ui/input"
import { User, X, Check, AlertCircle, Loader2 } from "lucide-react"
import { useAutocomplete, type AutocompleteItem } from "@/hooks/use-autocomplete"
import React, { useCallback } from "react"

interface AutocompleteInputProps<T extends AutocompleteItem> {
    // Para modo local (items estáticos)
    items?: T[]

    // Para modo API (búsqueda asíncrona)
    searchFn?: (query: string) => Promise<T[]>

    // Props comunes
    placeholder?: string
    onSelect?: (item: T) => void
    value?: string
    onChange?: (value: string) => void
    showAllOnFocus?: boolean
    showValidation?: boolean
    required?: boolean
    className?: string
    debounceMs?: number
    minQueryLength?: number
    renderItem?: (item: T, isSelected: boolean) => React.ReactNode
}

export function AutocompleteInput<T extends AutocompleteItem>({
                                                                  items = [],
                                                                  searchFn,
                                                                  placeholder = "Buscar...",
                                                                  onSelect,
                                                                  value,
                                                                  onChange,
                                                                  showAllOnFocus = false,
                                                                  showValidation = false,
                                                                  required = false,
                                                                  className = "",
                                                                  debounceMs = 300,
                                                                  minQueryLength = 1,
                                                                  renderItem,
                                                              }: AutocompleteInputProps<T>) {
    const {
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
    } = useAutocomplete({
        items,
        searchFn,
        onSelect,
        debounceMs,
        minQueryLength,
        showAllOnFocus,
    })

    // Sincronizar con valor externo
    React.useEffect(() => {
        if (value !== undefined && value !== query) {
            handleInputChange(value)
        }
    }, [value, query, handleInputChange])

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value
            handleInputChange(newValue)
            onChange?.(newValue)
        },
        [handleInputChange, onChange],
    )

    const defaultRenderItem = useCallback((item: T, isSelected: boolean) => {
        // Renderizado mejorado para items con más información (modo API)
        if ("email" in item) {
            return (
                <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                        <User className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                        <div className="text-xs text-gray-500 truncate">{(item as any).email}</div>
                    </div>
                    {"isActive" in item && !(item as any).isActive && (
                        <div className="flex-shrink-0">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                Inactivo
              </span>
                        </div>
                    )}
                </div>
            )
        }

        // Renderizado simple para items básicos (modo local)
        return (
            <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{item.name}</span>
            </div>
        )
    }, [])

    const isValidSelection = selectedItem !== null
    const hasQuery = query.trim().length > 0
    const isApiMode = !!searchFn

    return (
        <div className="relative">
            <div className="relative">
                <Input
                    ref={inputRef}
                    value={query}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    placeholder={placeholder}
                    required={required}
                    autoComplete="off"
                    className={`w-full rounded-md bg-gray-100 p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:bg-white transition-all duration-200 ${
                        showValidation && hasQuery
                            ? isValidSelection
                                ? "ring-2 ring-green-400 bg-green-50"
                                : "ring-2 ring-amber-400 bg-amber-50"
                            : ""
                    } ${className}`}
                />

                {/* Indicadores en el input */}
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                    {isLoading && <Loader2 className="h-4 w-4 text-gray-400 animate-spin" />}
                    {showValidation && hasQuery && !isLoading && (
                        <>
                            {isValidSelection ? (
                                <Check className="h-4 w-4 text-green-500" />
                            ) : (
                                <X className="h-4 w-4 text-amber-500" />
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Mensajes de estado */}
            {showValidation && hasQuery && !isLoading && (
                <div className="mt-1">
                    {isValidSelection ? (
                        <div className="text-xs text-green-600 flex items-center gap-1">
                            <Check className="h-3 w-3" />
                            {isApiMode ? "Usuario seleccionado" : "Selección válida"}
                        </div>
                    ) : (
                        <div className="text-xs text-amber-600 flex items-center gap-1">
                            <X className="h-3 w-3" />
                            Seleccione una opción de la lista
                        </div>
                    )}
                </div>
            )}

            {/* Error de API */}
            {error && (
                <div className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {error}
                </div>
            )}

            {/* Lista de sugerencias */}
            {showSuggestions && filteredItems.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-64 overflow-y-auto z-20">
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.id}
                            ref={(el) => (suggestionRefs.current[index] = el)}
                            className={`px-3 py-3 cursor-pointer transition-colors duration-150 ${
                                index === selectedIndex
                                    ? isApiMode
                                        ? "bg-blue-50 border-l-2 border-blue-500"
                                        : "bg-gray-100 text-gray-900"
                                    : "hover:bg-gray-50"
                            } ${index === 0 ? "rounded-t-md" : ""} ${
                                index === filteredItems.length - 1 ? "rounded-b-md" : isApiMode ? "border-b border-gray-100" : ""
                            }`}
                            onClick={() => handleSuggestionClick(item)}
                        >
                            {renderItem
                                ? renderItem(item, index === selectedIndex)
                                : defaultRenderItem(item, index === selectedIndex)}
                        </div>
                    ))}
                </div>
            )}

            {/* Estado de carga */}
            {isLoading && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-3">
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {isApiMode ? "Buscando usuarios..." : "Cargando..."}
                    </div>
                </div>
            )}

            {/* Sin resultados */}
            {!isLoading && showSuggestions && filteredItems.length === 0 && hasQuery && query.length >= minQueryLength && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-3">
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {isApiMode ? "No se encontraron usuarios" : "No hay coincidencias"}
                    </div>
                </div>
            )}
        </div>
    )
}

