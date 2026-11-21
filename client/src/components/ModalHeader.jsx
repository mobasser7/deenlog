

export default function ModalHeader({ title, onClose }){
    return(
        <header>
            <h2>{title}</h2>
            <button type="button" aria-label="Close" onClick={onClose}>close</button>
        </header>
    )
}