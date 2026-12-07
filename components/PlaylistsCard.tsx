import ProjectCard from './ProjectCard';

export default function PlaylistCard() {
    return (
        <ProjectCard
            title="Playlists"
            label="Ongoing . Solo project"
            statusColour="text-blue-500"
            description="A full-stack web application for organising and managing video playlists from different platforms across the internet."
            technologies={['Next.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Redis']}
            href="/projects/playlists"
            featured
        />
    );
}
