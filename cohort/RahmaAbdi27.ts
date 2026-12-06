interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Rahma Najma Abdi",
    location: "Garsen, Tana River County, Kenya",
    goals: [
        "Become a skilled software developer",
        "Build real-world applications",
        "Improve my problem-solving skills",
        "Work with other developers"
    ],
    githubUrl: "https://github.com/RahmaAbdi27"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, from ${member.location}. My goals are to ${member.goals.join(", ")}. Find me on GitHub: ${member.githubUrl ?? "Not provided"}.`;
}

console.log(introduce(member));