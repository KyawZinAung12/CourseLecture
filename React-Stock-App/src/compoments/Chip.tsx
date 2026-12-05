export function Chip({text}: {text:string}){
    return (
        <button className="bg-slate-100 py-1 px-3.5 rounded-xl text-slate-700 hover:text-black hover:bg-slate-300 cursor-pointer text-sm">
            {text}
        </button>
    );       
}