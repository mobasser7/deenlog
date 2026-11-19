import UserMenu from './UserMenu'

export default function Header(){
   return (
    <header>
        <div className="header-actions">
            <h1>Deenlog</h1>
            <UserMenu />
        </div>
    </header>
   )
}