import ProjectCard from '@/components/ProjectCard';

export default function VinylAppCard() {
    return (
        <ProjectCard
            title="Vinality"
            label="Current . Solo project"
            statusColour="text-green-600"
            description="A vinyl collection management app integrating the Discogs API and OAuth authentication, with planned features for collection management, listening analytics and personalised music recommendations."
            technologies={['Flutter', 'Dart', 'Oauth 1.0', 'BetterAuth', 'TypeScript', 'Express']}
            href="/projects/vinality"
        />
    );
}
