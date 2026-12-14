const Banner = () => {
    return (
        <div className="container mx-auto text-center py-[75px] space-y-16">
            <span className="badge">Built for students who like to see progress</span>
            <h2 className="font-semibold text-5xl max-w-[700px] mx-auto">Turn big goals into daily tasks you'll actually finish</h2>
            <p className="max-w-[540px] mx-auto">Set a goal, break it into tasks, and watch a progress bar move every time you check one off. No spreadsheets, no guessing what to study next.s </p>

            <div className="flex gap-2 items-center justify-center">
                <button className="btn bg-[#0e7c66] text-white">Get Started</button>
                <button className="btn ">See how it works</button>
            </div>

            <div className="card bg-base-100 w-[550px] shadow-sm space-y-4 text-black py-4 px-[20px] mx-auto">
                <div className="flex justify-between items-center gap-4">
                    <h2 className="font-bold text-2xl">Today's progress</h2>
                    <p>50% complete</p>
                </div>
                <progress className="progress h-[9px] text-[#0e7c66]" value="50" max="100"></progress>

                <ul className="space-y-2.5 pt-1">
                    {/* Option 1 */}
                    <li className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-white">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center border border-[#0e7c66] text-[#0e7c66]">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </span>
                        <span className="text-sm font-medium line-through text-gray-500 decoration-gray-400">
                            Solve 10 integration problems
                        </span>
                    </li>

                    {/* Option 2 */}
                    <li className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-white">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center border border-[#0e7c66] text-[#0e7c66]">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </span>
                        <span className="text-sm font-medium line-through text-gray-500 decoration-gray-400">
                            Read Chapter 4: Cell Structure
                        </span>
                    </li>

                    {/* Option 3 */}
                    <li className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 bg-white">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center border border-gray-300 text-gray-300">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        </span>
                        <span className="text-sm font-medium text-gray-800">
                            Write essay outline
                        </span>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Banner;