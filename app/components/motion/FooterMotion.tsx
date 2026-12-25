
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface FooterMotionProps {
    children: React.ReactNode;
}

export default function FooterMotion({ children }: FooterMotionProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (reducedMotion.matches) return;

        const groups = container.querySelectorAll("[data-footer-group]");
        const line = container.querySelector("[data-footer-line]");
        const brand = container.querySelector("[data-footer-brand]");
        const copyright = container.querySelector("[data-footer-copyright]");

        const context = gsap.context(() => {
            gsap.set(groups, { autoAlpha: 0, y: 24 });

            if (line) {
                gsap.set(line, {
                    scaleX: 0,
                    transformOrigin: "left center",
                });
            }

            if (brand) gsap.set(brand, { autoAlpha: 0, y: 16 });
            if (copyright) gsap.set(copyright, { autoAlpha: 0 });

            const timeline = gsap.timeline({ paused: true });

            timeline.to(groups, {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                stagger: 0.12,
                ease: "elastic.out(1, 0.75)",
            });

            if (line) {
                timeline.to(
                    line,
                    {
                        scaleX: 1,
                        duration: 0.8,
                        ease: "power3.out",
                    },
                    "-=0.35"
                );
            }

            if (brand) {
                timeline.to(
                    brand,
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.7,
                        ease: "power3.out",
                    },
                    "-=0.2"
                );
            }

            if (copyright) {
                timeline.to(
                    copyright,
                    {
                        autoAlpha: 1,
                        duration: 0.6,
                        ease: "power2.out",
                    },
                    "-=0.35"
                );
            }

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        timeline.play();
                        observer.disconnect();
                    }
                },
                {
                    rootMargin: "300px 0px",
                    threshold: 0,
                }
            );

            observer.observe(container);

            return () => {
                observer.disconnect();
            };
        }, container);

        return () => context.revert();
    }, []);

    return <div ref={containerRef}>{children}</div>;
}
