
import type { ReactNode } from "react";

type Props = {
    title: string;
    icon: ReactNode;
    value: any;
    label: ReactNode;
}

export function Card({title,icon,value,label}:Props) {
    return (
        <div className="flex flex-col bg-white rounded-xl shadow p-5 border border-slate-200 gap-3">
            <div className="flex justify-between items-center">
                <h2 className="text-slate-500">{title}</h2>
                {icon}
            </div>
            <div>
                <span className="text-2xl font-bold">{ value }</span>
                { label }
            </div>
        </div>
    )
}