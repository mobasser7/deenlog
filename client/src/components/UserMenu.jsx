import { useState } from 'react';
import {useMe, useLogout} from '../hooks/queries';

export default function UserMenu() {

    const { data } = useMe();
    const logout = useLogout();

    const [isOpen, setIsOpen] = useState(false);

    if (!data) return null;

    return(
        <div>
            <button onClick={() => setIsOpen(!isOpen)} type = "button">{data.displayName}</button>
            {isOpen && (
                <ul>
                    <li>
                        <button 
                            type = "button"
                            onClick={() => logout.mutate()}
                            disabled={logout.isPending}>
                            Logout
                        </button>
                    </li>
                </ul>
            )}
        </div>
    )
}