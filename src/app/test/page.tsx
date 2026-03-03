import { prisma } from "@/lib/db";

export default async function TestPage(){
    const voices =await prisma.voice.findMany();
    return(
        <div className="p-8">
            <h2 className="text-2xl font-bold mb-4">Voices({voices.length})</h2>
            <ul className="space-y-2">
                {voices.map((voice) => (
                    <li key={voice.id}>{voice.name}-{voice.variant}</li>
                ))}
            </ul>
        </div>
    )
}