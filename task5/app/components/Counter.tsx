"use client";

import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);
    console.log("Counter rendered");

    return (
        <button
            onClick={() => setCount(count + 1)}
            className="mt-6 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
            Clicked {count} times
        </button>
    );
}