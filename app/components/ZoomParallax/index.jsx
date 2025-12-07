"use client";

import React, { useRef, useEffect } from 'react'
import styles from './styles.module.scss'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Picture1 from '../../../public/images/1.jpg'
import Picture2 from '../../../public/images/2.jpg'
import Picture3 from '../../../public/images/3.jpg'
import Picture4 from '../../../public/images/4.jpg'
import Picture5 from '../../../public/images/5.jpg'

// Array mit allen Bildern
const pictures = [
    { src: Picture1, alt: "Picture 1" },
    { src: Picture2, alt: "Picture 2" },
    { src: Picture3, alt: "Picture 3" },
    { src: Picture4, alt: "Picture 4" },
    { src: Picture5, alt: "Picture 5" }
];



// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function index() {

    const containerRef = useRef(null);
    const elRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const el = elRef.current;

        if (!container || !el) return;

        console.log("Container and Element found:", container, el);

        // GSAP ScrollTrigger Animation auf das .el Element
        gsap.fromTo(el,
            {
                scale: 1
            },
            {
                scale: 4, // Zufallszahl zwischen 0.2 und 0.4
                ease: "none",
                scrollTrigger: {
                    trigger: container,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true,
                    pin: false,
                    markers: true,
                    
                },
            }
        );

        const imageContainers = el.querySelectorAll(`.${styles.imageContainer}`);
        imageContainers.forEach((imgContainer) => {

            console.log("Animating image container:", imgContainer);
            gsap.to(imgContainer,
                {
                    scale: 1 + Math.random() * (0.1 + 0.05), // Zufallszahl zwischen 0.2 und 0.4
                    ease: "none",
                    scrollTrigger: {
                        scrub: true,
                        markers: true
                    }
                }
            );
        });

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };

    }, []);

    return (
        <>
            <div ref={containerRef} className={styles.container}>
                <div className={styles.sticky}>
                    <div ref={elRef} className={styles.el}>
                        {pictures.map((picture, index) => (
                            <div
                                key={index}
                                className={styles.imageContainer}
                            >
                                <Image
                                    src={picture.src}
                                    fill
                                    alt={picture.alt}
                                    placeholder="blur"
                                />
                            </div>
                        ))}
                    </div>

                </div>

            </div>
            <div style={{ height: "100vh" }}>

            </div>
        </>
    )
}


