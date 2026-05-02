import { Link } from "@tanstack/react-router";

const Header = () => {
    return (
        <>
            <div className="mt-5 border-2 rounded-xl mx-25 p-4">
                <div className="flex justify-between">
                    <div>
                        <span className="mx-5">Logo</span>
                        <button className="mx-5">Features</button>
                        <button className="mx-5">Contact</button>
                        <button className="mx-5">Pricing</button>
                    </div>
                    <div>
                        <Link 
                        to="/signup"
                        className="mx-5">
                            Get Started
                        </Link>
                        <Link 
                        to="/login"
                        className="mx-5">
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header;