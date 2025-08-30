import AuthHeader from "./auth-header"
import { Input } from "./ui/input"

export const Header = async () => {
    return (
        <header className="border-b py-4 mb-6">
            <div className="grid grid-cols-3 items-center gap-4">
                <div className="flex justify-start">
                    <h1 className="font-bold text-2xl">Discuss</h1>
                </div>
                <div className="flex justify-center">
                    <Input placeholder="Search discussions..." className="max-w-md" />
                </div>
                <div className="flex justify-end gap-2">
                    <AuthHeader/>
                </div>
            </div>
        </header>
    )
}
