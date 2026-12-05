import { ref, onMounted } from 'vue'
import { FEATURED_REPO_NAMES } from '@/constants/featured-projects'
import type { Repo, ContributionRepo, BlogPostItem } from '@/types/github'

/**
 * GitHub 与博客数据获取 composable
 */
export const useGitHubData = () => {
    const projects = ref<Repo[]>([])
    const contributions = ref<ContributionRepo[]>([])
    const posts = ref<BlogPostItem[]>([])
    const loading = ref(true)
    const error = ref(false)
    const postsLoading = ref(true)
    const postsError = ref(false)

    const baseUrl = import.meta.env.BASE_URL

    /**
     * 获取项目数据
     */
    const fetchProjects = async () => {
        try {
            const res = await fetch(`${baseUrl}data/projects.json`)
            if (!res.ok) throw new Error('Failed to fetch projects.json')
            const data: Repo[] = await res.json()
            const filtered = data.filter(
                (repo) => !FEATURED_REPO_NAMES.has(repo.name.toLowerCase()),
            )

            console.log('Fetched projects:', filtered.length)

            projects.value = filtered
        } catch (e) {
            console.error('Failed to fetch projects.json', e)
            error.value = true
        }
    }

    /**
     * 获取贡献数据
     */
    const fetchContributions = async () => {
        try {
            const res = await fetch(`${baseUrl}data/contributions.json`)
            if (!res.ok) throw new Error('Failed to fetch contributions.json')
            const data: ContributionRepo[] = await res.json()

            console.log('Fetched contributions:', data.length)

            contributions.value = data
        } catch (e) {
            console.error('Failed to fetch contributions.json', e)
        }
    }

    /**
     * 获取近期博客文章数据
     */
    const fetchPosts = async () => {
        try {
            const res = await fetch(`${baseUrl}data/posts.json`)
            if (!res.ok) throw new Error('Failed to fetch posts.json')
            const data: BlogPostItem[] = await res.json()

            console.log('Fetched posts:', data.length)

            posts.value = data
        } catch (e) {
            console.error('Failed to fetch posts.json', e)
            postsError.value = true
        } finally {
            postsLoading.value = false
        }
    }

    /**
     * 并行加载所有数据
     */
    const loadData = async () => {
        await Promise.all([
            Promise.all([fetchProjects(), fetchContributions()])
                .catch((e) => {
                    console.error('Data fetch error:', e)
                    error.value = true
                })
                .finally(() => {
                    loading.value = false
                }),
            fetchPosts(),
        ])
    }

    onMounted(() => {
        loadData()
    })

    return {
        projects,
        contributions,
        posts,
        loading,
        error,
        postsLoading,
        postsError,
    }
}
