"use client";
import { ITask } from "@/types/tasks";
import React, { FormEventHandler, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import Modal from "./Modal";
import { useRouter } from "next/navigation";
import { deleteTodo, editTodo } from "@/api";

interface TaskProps {
  task: ITask;
}

const Task: React.FC<TaskProps> = ({ task }) => {
  const router = useRouter();
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false);
  const [openModalDeleted, setOpenModalDeleted] = useState<boolean>(false);
  const [taskToEdit, setTaskToEdit] = useState<string>(task.text);

  const handleSubmitEditTodo: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    await editTodo({
      id: task.id,
      text: taskToEdit,
    });

    setTaskToEdit("");
    setOpenModalEdit(false);
    router.refresh();
  };


  const handleDeleTask=async(id:string)=>{
    await deleteTodo(id)
    setOpenModalDeleted(false)
    router.refresh()
  }
  return (
    <tr key={task.id} className="hover:bg-base-300">
      <td className="font-bold w-full">{task.text}</td>
      <td className="flex gap-5">
        <FiEdit
          onClick={() => setOpenModalEdit(true)}
          size={25}
          color="blue"
          className="cursor-pointer"
        />

        {/* edit modal */}

        <Modal modalOpen={openModalEdit} setModalOpen={setOpenModalEdit}>
          <form onSubmit={handleSubmitEditTodo}>
            <h3 className="font-bold text-lg">Edit Task</h3>
            <div className="modal-action">
              <input
                value={taskToEdit}
                onChange={(e) => setTaskToEdit(e.target.value)}
                type="text"
                placeholder="Type here..."
                className="input input-bordered w-full"
              />
              <button type="submit" className="btn btn-primary">
               Change
              </button>
            </div>
          </form>
        </Modal>
        <FiTrash2 onClick={()=>setOpenModalDeleted(true)} size={25} color="red" className="cursor-pointer" />

        {/* delete modal */}
        <Modal modalOpen={openModalDeleted} setModalOpen={setOpenModalDeleted}>
          <h3 className="text-lg">Are you sure, you want to delete this task!</h3>
          <div className="modal-action flex gap-x-3">
            <button className="btn-error btn text-white" onClick={()=>setOpenModalDeleted(false)}>
              No
            </button>
            <button className="btn btn-success text-white" onClick={()=>handleDeleTask(task.id)}>
              Yes
            </button>
          </div>
        </Modal>
      </td>
    </tr>
  );
};

export default Task;
