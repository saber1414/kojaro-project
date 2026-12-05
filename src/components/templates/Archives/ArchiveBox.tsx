"use client"
import React, { useState } from 'react'
import ReviewingContent from './ReviewingContent';
import Contents from './Contents';

const ArchiveBox = () => {
    return (
        <div className='mt-8 container'>
            <div className="flex gap-x-4">
                <div className="lg:w-[25%] w-0 lg:basis-[25%] basis-0 lg:block hidden">
                    <ReviewingContent />
                </div>
                <div className="lg:w-[75%] lg:basis-[75%] w-full basis-full">
                    <Contents />
                </div>
            </div>
        </div>
    )
}

export default ArchiveBox;