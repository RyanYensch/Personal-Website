import type { Project } from "../../types/projects";

export const MotionDance: Project = {
    slug: "motiondance",
    title: "MotionDance",
    summary: "A computer vision platform for practising dance and comparing recorded movements against reference videos, developed as a UNSW COMP3900 team project.",
    tags: [
        "Python", "TypeScript", "React", "Next.js", "FastAPI", "OpenCV", "YOLO", "MediaPipe",
        "PostgreSQL", "MinIO", "Docker", "Docker Compose", "Nginx", "Cloudflare Tunnel", "GitLab CI/CD", "Locust"
    ],
    coverImage: "/branding/opencv-logo.svg",
    sections: [
        {
            heading: "Pose estimation and dancer tracking",
            body: "I worked on the reference video pipeline using YOLO person detection and segmentation, multi-dancer identity tracking and MediaPipe pose landmarks. The pipeline preserves frame timestamps and allows users to select a dancer for comparison."
        },
        {
            heading: "Ghost skeleton overlay",
            body: "I implemented a time-synchronised reference skeleton overlay for webcam and uploaded-video results, using 3D pose normalisation and projection to adapt the reference pose to the comparison dancer while preserving meaningful movement differences."
        },
        {
            heading: "Deployment and performance",
            body: "I configured a self-hosted Docker Compose deployment with GitLab CI/CD, PostgreSQL, MinIO, Nginx and Cloudflare Tunnel. I also tested pose caching and ran Locust benchmarks for video uploads, browsing and mixed workloads under different resource limits."
        }
    ]
};
