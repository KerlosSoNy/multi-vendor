import { useState } from "react";


interface Chip {
    label: string;
    id: number;
}

export default function ChoiceChip({ chips }: { chips: Chip[] }) {
    const [activeIds, setActiveIds] = useState<number[]>([]);

    const toggleChip = (id: number) => {
        setActiveIds((prevActiveIds) =>
            prevActiveIds.includes(id)
                ? prevActiveIds.filter(activeId => activeId !== id)
                : [...prevActiveIds, id]
        );
    };

    return (
        <div className="flex space-x-2 mt-[12px]">
            {chips.map((chip) => (
                <span
                    key={chip.id}
                    onClick={() => toggleChip(chip.id)}
                    className={`cursor-pointer px-3 py-1 rounded-full font-bold text-[10px] border-[1px] border-main-color flex items-center ${activeIds.includes(chip.id) ? 'bg-main-color text-white' : 'bg-white text-main-color'
                        }`}
                >
                    {chip.label}
                </span>
            ))}
        </div>
    );
}