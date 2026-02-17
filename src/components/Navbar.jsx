

function Navbar(){
    return(
       <nav className="bg-slate-800 text-white flex justify-around items-center min-h-[10vh]">
            <div className="text-4xl logo font-bold">
                <span className="text-green-400"> &lt; </span> <span> pass</span>
             <span className="text-green-400">Op/&gt; </span>
            </div>
            <ul>
                <li className="flex gap-4">
                    <a className="hover:font-bold" href="/">Home</a>
                    <a className="hover:font-bold" href="#">About</a>
                    <a className="hover:font-bold" href="#">Contact</a>
                </li>
            </ul>
       </nav>
    )
}

export default Navbar