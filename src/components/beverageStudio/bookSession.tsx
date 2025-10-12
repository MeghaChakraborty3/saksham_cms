import { BeverageSection } from '@/app/beverage-studio/page';
import Image from 'next/image';
import React from 'react';

export default function Gallery({ data }: { data: BeverageSection | undefined }) {
    if (!data) return null;



    return (
       
    );
}
