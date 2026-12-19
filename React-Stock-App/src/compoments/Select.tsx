import { ChevronDown } from "lucide-react";


export function Select({ options, handleCallBack }: { options: { value: string; label: string; }[], handleCallBack: (value: string) => void }) {
    const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        handleCallBack(e.target.value);
    }
    return (
        <div className="relative inline-block">

            <select onChange={handleSelect}
                className="appearance-none outline-none border border-slate-300 px-3 py-2 pr-6 rounded-lg text-sm cursor-pointer bg-slate-100 hover:border-indigo-300">
                {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>

            <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500"
            />
        </div>
    );
}