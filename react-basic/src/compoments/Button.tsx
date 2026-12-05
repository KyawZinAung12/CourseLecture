type Props = {
    text : string;
    click : (value : number) => void;
}

export const Button = ({text,click} : Props) => {

    const handleClick = () =>{
        click(2);
    }
    return <button className="btn" onClick={handleClick}>{text}</button>
}