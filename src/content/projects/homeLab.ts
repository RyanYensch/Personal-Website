import type { Project } from "../../types/projects";

export const HomeLab: Project = {
    slug: "homelab",
    title: "Homelab",
    summary: "A self-hosted infrastructure setup for running personal services, experimenting with Linux and deploying software projects.",
    tags: [
        "Proxmox VE", "KVM", "LXC", "Linux", "Debian", "Docker", "Docker Compose", "TrueNAS",
        "NFS", "GitLab CI/CD", "GitLab Runner", "Nginx", "Cloudflare Tunnel", "Tailscale", "TCP Networking"
    ],
    coverImage: "/branding/proxmox-logo.svg",
    sections: [
        {
            heading: "Virtualisation and storage",
            body: "I built a three-node Proxmox VE cluster using small desktop PCs, configured Linux virtual machines and containers, and tested container migration between hosts. A separate TrueNAS server provides network storage using NFS."
        },
        {
            heading: "Self-hosted services",
            body: "I run Docker Compose services including Immich, Jellyfin, a notes server and a Discord bot. I use Tailscale for private remote access and Cloudflare Tunnel for selected web services, and manage service configuration and networking on Linux."
        },
        {
            heading: "Continuous integration and deployment",
            body: "I configured a self-hosted GitLab Runner for MotionDance deployments, with automated Docker builds, service updates and post-deployment health checks. Nginx acts as the reverse proxy for the application."
        }
    ]
};
