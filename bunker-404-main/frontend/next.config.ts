import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'placekitten.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: "https",
                hostname: "picsum.photos",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "dummyimage.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "randomuser.me",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "ejemplo.com",
                port: "",
                pathname: "/**",
            }
        ],
    },
};

export default nextConfig;
