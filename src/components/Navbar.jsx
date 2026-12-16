import { LuNotebookPen } from "react-icons/lu"

const Navbar = () => {
    return (
        <div className="bg-[#f4f4f4]">
            <nav className="flex justify-between gap-4 items-center py-4 container mx-auto">
                <span className="flex gap-1">
                    <LuNotebookPen className="bg-[#0e7c66] px-1 rounded-md text-white h-[35px] w-[35px]" />
                    <div className="my-2 text-slate-950 font-bold">StudyFlow</div>
                </span>

                <ul className="flex items-center gap-8 text-slate-700">
                    <li><a href="">Features</a></li>
                    <li><a href="">How it works</a></li>
                    <li><a href="">Pricing</a></li>
                    <li><a href="">FAQ</a></li>
                </ul>

                <div className="flex gap-3 items-center">
                    <button className="px-4 py-2 rounded-md font-semibold text-slate-800">Login </button>
                    <button className="bg-[#0e7c66] px-4 py-2 rounded-md font-bold text-xl text-white">Get Started</button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar;