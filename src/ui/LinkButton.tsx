import React from 'react'
import { Link } from 'react-router-dom'
import { twMerge } from 'tailwind-merge';

interface Props{
    showbutton: boolean;
    link: string;
    className: string;
}

const LinkButton = ({showbutton, link, className}: Props) => {
        const newClassName = twMerge("bg-zinc-800 text-white hover:bg-zinc-600 py-2.5 px-6 rounded-md flex items-center gap-2 duration-200 cursor-pointer",className);
  return (
    <Link to={link ? link : "/"} className={newClassName}>
        {showbutton && (
            <button >
                Go to Home
            </button>
        )}

    </Link>

  )
}

export default LinkButton