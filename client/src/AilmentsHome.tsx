import { Link } from '@mui/material'

export default function AilmentsHome() {
    return (
        <>
            <h1>Ailments</h1>
            <ol>
                <li><Link href="/ailments/toothache">Toothache</Link></li>
                <li><Link href="/ailments/cold">Cold</Link></li>
            </ol>
        </>
    );
}