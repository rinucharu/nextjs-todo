interface ModalProps{
  modalOpen:boolean,
  setModalOpen:(open:boolean)=>boolean | void
  children:React.ReactNode
}

const Modal:React.FC<ModalProps> = ({modalOpen,setModalOpen,children}) => {
  return (
    <dialog id="my_modal_3" className={`${modalOpen? "modal modal-open" : ""}`}>
      <div className="modal-box">
        <form method="dialog">
          {/* if there is a button in form, it will close the modal */}
          <button onClick={()=>setModalOpen(false)} className="btn btn-sm btn-rounded btn-ghost absolute right-2 top-2">
            ✕
          </button>
        </form>
    {children}
      </div>
    </dialog>
  );
};

export default Modal;
