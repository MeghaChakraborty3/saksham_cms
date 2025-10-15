import { } from '@/app/contact-us/page';
import React from 'react';

export default function GetInTouch({ data }: { data: | undefined }) {
    if (!data) return null;

    return (
        <h1>getInTouch</h1>
    );
}
