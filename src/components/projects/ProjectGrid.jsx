'use client';

import { useMemo, useState } from 'react';
import { PROJECTS, getProjectCategories } from '@/data/projects';
import ProjectFilters from '@/components/projects/ProjectFilters';
import ProjectSearch from '@/components/projects/ProjectSearch';
import ProjectCard from '@/components/projects/ProjectCard';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';

export default function ProjectGrid() {
  const categories = useMemo(() => getProjectCategories(), []);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalized) return true;

      const inTitle = project.title.toLowerCase().includes(normalized);
      const inCategory = project.category.toLowerCase().includes(normalized);
      const inStack = project.stack.some((tech) =>
        tech.toLowerCase().includes(normalized)
      );

      return inTitle || inCategory || inStack;
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div>
      <div className="projects-toolbar">
        <ProjectFilters
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
        <ProjectSearch query={searchQuery} onChange={setSearchQuery} />
      </div>

      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={(idx % 2) * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="mono-label">0 Matches Found</span>
          <h3>No projects match your current filter.</h3>
          <p>
            Try searching for another technology (such as Next.js, PostgreSQL, or WebSockets) or
            reset your filters to view the full archive.
          </p>
          <Button variant="secondary" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
}
