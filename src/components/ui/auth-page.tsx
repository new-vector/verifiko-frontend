'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './button';

import {
	AppleIcon,
	AtSignIcon,
	ChevronLeftIcon,
} from 'lucide-react';
import { Input } from './input';
import { cn } from '@/lib/utils';

export function AuthPage() {
	return (
		<main className="relative md:h-screen md:overflow-hidden lg:grid lg:grid-cols-2">
			{/* ── Left panel: teal/mint mesh gradient ── */}
			<div className="relative hidden h-full flex-col border-r border-white/20 p-10 lg:flex overflow-hidden">
				{/* Mesh gradient background matching hero palette */}
				<div
					className="absolute inset-0"
					style={{
						background:
							'linear-gradient(135deg, #3ba8ab 0%, #6bc5c5 25%, #4db89a 50%, #b8e86e 75%, #6bc5c5 100%)',
					}}
				/>
				{/* Soft radial overlays for depth */}
				<div
					className="absolute inset-0"
					style={{
						background:
							'radial-gradient(ellipse 80% 60% at 30% 20%, rgba(59,168,171,0.6) 0%, transparent 60%)',
					}}
				/>
				<div
					className="absolute inset-0"
					style={{
						background:
							'radial-gradient(ellipse 60% 80% at 70% 80%, rgba(184,232,110,0.4) 0%, transparent 60%)',
					}}
				/>
				{/* Bottom fade to darker teal */}
				<div className="absolute inset-0 z-10 bg-gradient-to-t from-[#2a8a8d]/60 to-transparent" />

				{/* Logo */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
					className="z-20 flex items-center gap-2.5"
				>
					<VerifikoMark className="size-7" />
					<p className="text-xl font-bold tracking-tight text-white">Verifiko</p>
				</motion.div>

				{/* Testimonial */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
					className="z-20 mt-auto"
				>
					<blockquote className="space-y-3">
						<p className="text-xl leading-relaxed text-white/95 font-medium">
							&ldquo;Verifiko simplified our entire funding journey, from pitch
							to term sheet in under two weeks. Simply goated.&rdquo;
						</p>
						<footer className="font-mono text-sm font-semibold text-white/70">
							~ Sarah Mitchell, CEO @ GreenPath Solutions
						</footer>
					</blockquote>
				</motion.div>

				{/* Animated floating paths */}
				<div className="absolute inset-0 z-[15]">
					<FloatingPaths position={1} />
					<FloatingPaths position={-1} />
				</div>
			</div>

			{/* ── Right panel: white clean login ── */}
			<div className="relative flex min-h-screen flex-col justify-center p-4 bg-white">
				{/* Soft ambient decoration */}
				<div
					aria-hidden
					className="absolute inset-0 isolate contain-strict -z-10 opacity-40"
				>
					<div
						className="absolute top-0 right-0 h-[500px] w-[400px] -translate-y-1/4 rounded-full"
						style={{
							background:
								'radial-gradient(68.54% 68.72% at 55.02% 31.46%, rgba(59,168,171,0.08) 0%, rgba(107,197,197,0.03) 50%, rgba(77,184,154,0.01) 80%)',
						}}
					/>
					<div
						className="absolute bottom-0 left-0 h-[400px] w-[300px] translate-y-1/4 rounded-full"
						style={{
							background:
								'radial-gradient(50% 50% at 50% 50%, rgba(184,232,110,0.06) 0%, rgba(77,184,154,0.02) 80%, transparent 100%)',
						}}
					/>
				</div>

				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.5, delay: 0.3 }}
					className="absolute top-7 left-5"
				>
					<Button variant="ghost" className="text-slate-600 hover:text-slate-900" asChild>
						<a href="/">
							<ChevronLeftIcon className="size-4 me-2" />
							Home
						</a>
					</Button>
				</motion.div>

				<div className="mx-auto space-y-5 sm:w-sm">
					{/* Mobile logo */}
					<motion.div
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.15 }}
						className="flex items-center gap-2.5 lg:hidden"
					>
						<VerifikoMark className="size-7" />
						<p className="text-xl font-bold tracking-tight text-slate-900">Verifiko</p>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
						animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
						transition={{ duration: 0.7, delay: 0.25 }}
						className="flex flex-col space-y-1.5"
					>
						<h1 className="text-2xl font-bold tracking-tight text-slate-900">
							Welcome back
						</h1>
						<p className="text-base text-slate-500">
							Sign in to your Verifiko account or create a new one.
						</p>
					</motion.div>

					{/* Social auth buttons */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="space-y-2.5"
					>
						<Button
							type="button"
							size="lg"
							className="w-full bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all duration-200"
						>
							<GoogleIcon className="size-4 me-2.5" />
							Continue with Google
						</Button>
						<Button
							type="button"
							size="lg"
							className="w-full bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all duration-200"
						>
							<AppleIcon className="size-4 me-2.5" />
							Continue with Apple
						</Button>
						<Button
							type="button"
							size="lg"
							className="w-full bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all duration-200"
						>
							<GithubIcon className="size-4 me-2.5" />
							Continue with GitHub
						</Button>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5, delay: 0.55 }}
					>
						<AuthSeparator />
					</motion.div>

					{/* Email form */}
					<motion.form
						initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
						animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
						transition={{ duration: 0.7, delay: 0.6 }}
						className="space-y-2.5"
					>
						<p className="text-start text-xs text-slate-400">
							Enter your email address to sign in or create an account
						</p>
						<div className="relative h-max">
							<Input
								placeholder="your.email@example.com"
								className="peer ps-9 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:ring-[#3ba8ab]/30 focus-visible:border-[#3ba8ab]"
								type="email"
							/>
							<div className="text-slate-400 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
								<AtSignIcon className="size-4" aria-hidden="true" />
							</div>
						</div>

						<Button
							type="button"
							className="w-full text-white shadow-md transition-all duration-200 hover:shadow-lg"
							style={{
								background: 'linear-gradient(135deg, #3ba8ab 0%, #4db89a 100%)',
							}}
						>
							<span>Continue With Email</span>
						</Button>
					</motion.form>

					<motion.p
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.8 }}
						className="mt-8 text-sm text-slate-400"
					>
						By clicking continue, you agree to our{' '}
						<a
							href="#"
							className="text-[#3ba8ab] hover:text-[#2a8a8d] underline underline-offset-4 transition-colors"
						>
							Terms of Service
						</a>{' '}
						and{' '}
						<a
							href="#"
							className="text-[#3ba8ab] hover:text-[#2a8a8d] underline underline-offset-4 transition-colors"
						>
							Privacy Policy
						</a>
						.
					</motion.p>
				</div>
			</div>
		</main>
	);
}

function FloatingPaths({ position }: { position: number }) {
	const paths = Array.from({ length: 36 }, (_, i) => ({
		id: i,
		d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position
			} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position
			} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position
			} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
		width: 0.5 + i * 0.03,
	}));

	return (
		<div className="pointer-events-none absolute inset-0">
			<svg
				className="h-full w-full"
				viewBox="0 0 696 316"
				fill="none"
			>
				<title>Background Paths</title>
				{paths.map((path) => (
					<motion.path
						key={path.id}
						d={path.d}
						stroke="rgba(255,255,255,0.6)"
						strokeWidth={path.width}
						strokeOpacity={0.08 + path.id * 0.02}
						initial={{ pathLength: 0.3, opacity: 0.6 }}
						animate={{
							pathLength: 1,
							opacity: [0.3, 0.6, 0.3],
							pathOffset: [0, 1, 0],
						}}
						transition={{
							duration: 20 + Math.random() * 10,
							repeat: Number.POSITIVE_INFINITY,
							ease: 'linear',
						}}
					/>
				))}
			</svg>
		</div>
	);
}

const GoogleIcon = (props: React.ComponentProps<'svg'>) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
		{...props}
	>
		<g>
			<path d="M12.479,14.265v-3.279h11.049c0.108,0.571,0.164,1.247,0.164,1.979c0,2.46-0.672,5.502-2.84,7.669   C18.744,22.829,16.051,24,12.483,24C5.869,24,0.308,18.613,0.308,12S5.869,0,12.483,0c3.659,0,6.265,1.436,8.223,3.307L18.392,5.62   c-1.404-1.317-3.307-2.341-5.913-2.341C7.65,3.279,3.873,7.171,3.873,12s3.777,8.721,8.606,8.721c3.132,0,4.916-1.258,6.059-2.401   c0.927-0.927,1.537-2.251,1.777-4.059L12.479,14.265z" />
		</g>
	</svg>
);

const GithubIcon = (props: React.ComponentProps<'svg'>) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
		{...props}
	>
		<path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
	</svg>
);

const VerifikoMark = (props: React.ComponentProps<'svg'>) => (
	<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
		<rect width="32" height="32" rx="8" fill="url(#verifiko-gradient)" />
		<path
			d="M9 16.5L13.5 21L23 11"
			stroke="white"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<defs>
			<linearGradient id="verifiko-gradient" x1="0" y1="0" x2="32" y2="32">
				<stop stopColor="#3ba8ab" />
				<stop offset="1" stopColor="#4db89a" />
			</linearGradient>
		</defs>
	</svg>
);

const AuthSeparator = () => {
	return (
		<div className="flex w-full items-center justify-center">
			<div className="h-px w-full bg-slate-200" />
			<span className="px-3 text-xs text-slate-400 whitespace-nowrap">OR</span>
			<div className="h-px w-full bg-slate-200" />
		</div>
	);
};
