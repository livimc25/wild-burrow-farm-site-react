import logo from '../assets/logo.png'

export default Navbar

function Navbar() {
    return (
        <header className="bg-primary text-white">
            <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
                <a href="/" className="flex items-center space-x-3">
                    <div className="h-12 w-12 rounded-full overflow-hidden bg-transparent">
                        <img src={logo} alt="Wild Burrow Farm logo" className="h-full w-full object-cover"/>
                    </div>
                    <span>Wild Burrow Farm</span>
                </a>
                <div className="flex items-center space-x-4">
                    <ul className="hidden md:flex space-x-6">
                        <li><a href="/">Home</a></li>
                        <li><a href="/products">Products</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}