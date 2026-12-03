import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GitHubStats from './GitHubStats';
import GitHubTree from './GitHubTree';
import { 
  groupRepositoriesIntoBranches, 
  VERIFIED_REPOSITORIES, 
  GITHUB_USERNAME 
} from '../data/githubTreeData';
import { fadeInUp, defaultViewport } from '../utils/animations';
import './GitHubSection.css';

export default function GithubSection() {
  const [repositories, setRepositories] = useState(VERIFIED_REPOSITORIES);
  const [selectedRepo, setSelectedRepo] = useState(VERIFIED_REPOSITORIES[0]);
  const [selectedBranchId, setSelectedBranchId] = useState('react');
  const [statsData, setStatsData] = useState({
    repos: '7',
    commits: '176+',
    stars: '0',
    liveDemos: '4'
  });

  // Fetch real public GitHub profile & repositories
  useEffect(() => {
    let isMounted = true;

    async function fetchGithubData() {
      try {
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
        let publicReposCount = 7;
        if (userRes.ok) {
          const userData = await userRes.json();
          publicReposCount = userData.public_repos ?? 7;
          if (isMounted) {
            setStatsData(prev => ({
              ...prev,
              repos: String(publicReposCount)
            }));
          }
        }

        const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`);
        if (reposRes.ok) {
          const liveRepos = await reposRes.json();
          if (isMounted && Array.isArray(liveRepos) && liveRepos.length > 0) {
            // Merge live stats with verified descriptions & topics
            const merged = VERIFIED_REPOSITORIES.map(verified => {
              const live = liveRepos.find(r => r.name.toLowerCase() === verified.name.toLowerCase());
              if (!live) return verified;
              return {
                ...verified,
                description: live.description || verified.description,
                stargazers_count: live.stargazers_count ?? verified.stargazers_count,
                forks_count: live.forks_count ?? verified.forks_count,
                watchers_count: live.watchers_count ?? verified.watchers_count,
                updated_at: live.pushed_at || live.updated_at || verified.updated_at,
                defaultBranch: live.default_branch || verified.defaultBranch,
                homepage: live.homepage || verified.homepage,
                html_url: live.html_url || verified.html_url,
                topics: (live.topics && live.topics.length > 0) ? live.topics : verified.topics
              };
            });

            // Append any new public repos from live account
            liveRepos.forEach(live => {
              const exists = merged.some(m => m.name.toLowerCase() === live.name.toLowerCase());
              if (!exists) {
                merged.push({
                  id: live.name,
                  name: live.name,
                  fullName: live.full_name,
                  category: 'other',
                  description: live.description || 'Public GitHub project repository.',
                  language: live.language || 'Code',
                  visibility: live.visibility || 'Public',
                  defaultBranch: live.default_branch || 'main',
                  stargazers_count: live.stargazers_count ?? 0,
                  forks_count: live.forks_count ?? 0,
                  watchers_count: live.watchers_count ?? 0,
                  commits_count: 1,
                  updated_at: live.pushed_at || live.updated_at,
                  license: live.license?.spdx_id || 'Public',
                  homepage: live.homepage || undefined,
                  html_url: live.html_url,
                  topics: (live.topics && live.topics.length > 0) ? live.topics : [live.language || 'Code']
                });
              }
            });

            const totalStars = liveRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
            const totalCommits = merged.reduce((sum, r) => sum + (r.commits_count || 0), 0);
            const liveDemosCount = merged.filter(r => Boolean(r.homepage)).length;

            setRepositories(merged);
            setSelectedRepo(prev => merged.find(m => m.name === prev?.name) || merged[0]);
            setStatsData({
              repos: String(liveRepos.length || publicReposCount),
              commits: `${totalCommits}+`,
              stars: String(totalStars),
              liveDemos: String(liveDemosCount)
            });
          }
        }
      } catch (err) {
        console.warn('GitHub API offline or rate-limited. Utilizing verified portfolio cache.', err);
      }
    }

    fetchGithubData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Group into the 5 tree branches
  const branches = groupRepositoriesIntoBranches(repositories);

  const handleSelectRepo = (repo) => {
    setSelectedRepo(repo);
    // Find the category of this repo
    const parentBranch = branches.find(b => 
      b.repositories.some(r => r.name === repo.name)
    );
    if (parentBranch) {
      setSelectedBranchId(parentBranch.id);
    }
  };

  const handleSelectBranch = (branch) => {
    setSelectedBranchId(branch.id);
    if (branch.repositories && branch.repositories.length > 0) {
      setSelectedRepo(branch.repositories[0]);
    }
  };

  return (
    <section id="github" className="section-wrapper github-explorer-section">
      {/* Background ambient lighting gradients */}
      <div className="github-ambient-glow glow-1" aria-hidden="true" />
      <div className="github-ambient-glow glow-2" aria-hidden="true" />

      <div className="github-custom-container">
        {/* Top Header & Stat Cards Row */}
        <motion.div 
          className="github-section-top-row"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {/* Left Title Area */}
          <div className="github-header-text-block">
           
            <h2 className="github-main-heading">
              GitHub <span className="gradient-text-accent">Repository Explorer</span>
            </h2>

         
          </div>

          {/* Right Top Stat Cards */}
          <GitHubStats statsData={statsData} />
        </motion.div>

        {/* Main 3-Column Interactive Repository Explorer */}
        <motion.div 
          className="github-main-motion-canvas"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <GitHubTree
            branches={branches}
            selectedRepo={selectedRepo}
            onSelectRepo={handleSelectRepo}
            selectedBranchId={selectedBranchId}
            onSelectBranch={handleSelectBranch}
            statsData={statsData}
          />
        </motion.div>
      </div>
    </section>
  );
}
