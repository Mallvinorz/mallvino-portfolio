export const profile = {
	name: "Mallvino Rezza Amalleo",
	firstName: "Mallvino",
	role: "Android & Web Developer",
	about:
		"Android and web developer with experience building mobile applications using Kotlin and Flutter, and web applications using React and TypeScript. Currently working as an Android Developer at PT Sentuh Digital Teknologi. Previously contributed to fintech and digital payment products at PT Ranajaya Citaprasada Thani Indonesia. Passionate about creating scalable, maintainable, and user-centered solutions, and continually exploring modern technologies to build better software.",
	footerDescription:
		"Building scalable Android and cross-platform mobile applications with Kotlin, Flutter, and modern web technologies.",
	github: "https://github.com/Mallvinorz",
	// TODO: Add the real contact email and social profile URLs before launch.
	email: "",
	linkedin: "https://www.linkedin.com/in/mallvino-rezza-amalleo/",
	gitlab: "https://gitlab.com/Mallvinorz",
	cvPath: "/cv/CV-Mallvino-Rezza-Amalleo.pdf",
} as const;

export const skills = [
	{
		title: "Mobile Development",
		description: "Building performant and beautiful mobile apps for Android and iOS",
		items: ["Kotlin", "Jetpack Compose", "Flutter"],
	},
	{
		title: "Web Development",
		description: "Building fast, responsive, and maintainable web applications",
		items: ["React", "Vite.js", "TypeScript"],
	},
	{
		title: "Version Control System",
		description:
			"Managing source code, collaboration workflows, and version history using Git-based tools.",
		items: ["Git", "GitHub", "GitLab"],
	},
] as const;

export const experience = [
	{
		position: "Android Developer",
		company: "PT Sentuh Digital Teknologi",
		period: "Aug 2026 – Present",
		type: "Contract",
		// TODO: Add role details and technologies when provided.
		details: [],
		tech: [],
	},
	{
		position: "Mobile & Frontend Developer",
		company: "PT Ranajaya Citaprasada Thani Indonesia",
		period: "Oct 2024 – Present",
		type: "Full-time",
		details: [
			"Developed ticket scanner application for gatekeeper in Ticket Project",
			"Integrated PDAM Payment in TrustPay for EDC PPOB",
			"Designed UI/UX for Mobile and Web project",
			"Managed mobile app deployment process in the Play Store",
		],
		tech: ["Kotlin", "Flutter", "React"],
	},
	{
		position: "Web Developer - WordPress",
		company: "PT Mitra Bangun Kreatifa",
		period: "Aug 2025 – Nov 2025",
		type: "Contract",
		// TODO: Add role details and confirm the complete technology stack.
		details: [],
		tech: ["WordPress"],
	},
	{
		position: "Mobile Developer",
		company: "PT Insan Cendekia Nusantara",
		period: "Aug 2024 – Sep 2024",
		type: "Internship",
		// TODO: Add role details and technologies when provided.
		details: [],
		tech: [],
	},
	{
		position: "IT Support",
		company: "Lembaga Sertifikasi Profesi - P1 Universitas Negeri Malang",
		period: "Jul 2023 – Dec 2023",
		type: "Internship",
		// TODO: Add role details and technologies when provided.
		details: [],
		tech: [],
	},
] as const;

export const navigation = [
	{ label: "Profile", href: "/" },
	{ label: "Projects", href: "/projects" },
	{ label: "Blog", href: "/blog" },
	{ label: "Contact", href: "/contact" },
] as const;
