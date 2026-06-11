import React from 'react'
import { Navbar } from '../navbar/navbar'

export const
    About = () => {
        return (
            <div className='bg-black min-h-screen'>
                <Navbar/>
                <div className='pt-28 relative w-full h-[540px] overflow-hidden group'>
                <h1 className='font-serif text-4xl text-center text-white'>About Us</h1>
                <p className='text-lg italic font-serif leading-8 text-wrap text-white'>

                    At our core, we believe a watch is more than a way to tell time—it’s a way to tell a story.

                    Our journey began with a simple fascination for vintage timepieces: the craftsmanship, the character, and the quiet history each watch carries. Every scratch, every patina, every tick of the movement reflects a moment in time that once mattered to someone. We exist to preserve those moments and pass them on to new wrists and new stories.

                    We carefully source authentic vintage watches from around the world, focusing on quality, originality, and timeless design. Each piece in our collection is thoughtfully inspected and, when needed, serviced to ensure it continues to perform for years to come—without losing the charm that makes it unique.

                    We don’t believe in mass production or fleeting trends. Instead, we celebrate enduring style, mechanical artistry, and the individuality that comes with owning something truly rare.

                    Whether you’re a seasoned collector or discovering vintage watches for the first time, we’re here to help you find a piece that resonates with you—something that feels personal, meaningful, and built to last.

                    Because in a world that moves fast, we believe some things are worth holding onto.

                    **Timeless. Authentic. Yours.**
                </p>
                </div>
            </div>
        )
    }
