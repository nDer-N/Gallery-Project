
function Modal({ isOpen, onClose, children}) {

    if (isOpen) {
        return (
            <>
                <div className="modal-overlay" onClick={onClose}>
                    <div className="modal-content" onClick={(e)=> e.stopPropagation()}>
                        <button className="modal-close" onClick={onClose}>×</button>
                        {children}
                    </div>
                </div>
            </>
        )
    } else {return false}

}

export default Modal
