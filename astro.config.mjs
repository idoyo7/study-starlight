// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Kubernetes Study',
			defaultLocale: 'root',
			locales: {
				root: { label: '한국어', lang: 'ko' },
			},
			sidebar: [
				{ label: 'Introduction', link: '/' },
				{
					label: 'Chapters',
					items: [
						{ label: 'Chapters', slug: 'chapters' },
						{ label: 'VM과 컨테이너', slug: 'chapter1/container' },
						{ label: 'Kubernetes란', slug: 'chapter2/about-kubernetes' },
						{ label: 'Terraform으로 EKS 생성하기', slug: 'chapter3/eks-terraform' },
						{ label: 'Kubernetes 기본 리소스', slug: 'chapter4/kubernetes-resources' },
						{ label: 'Network On Kubernetes', slug: 'chapter5/eks-network' },
						{ label: 'Storage On Kubernetes', slug: 'chapter6/eks-storage' },
						{ label: '환경 구성을 위한 초석', slug: 'chapter7/provisioning' },
						{ label: 'Helm 깎기', slug: 'chapter8/helm' },
					],
				},
				{
					label: 'TIPS',
					items: [
						{ label: 'TIPS', slug: 'tips' },
						{ label: 'Docker 이미지 경량화', slug: 'tips/docker-optimization' },
					],
				},
			],
		}),
	],
});
