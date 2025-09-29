import {Issue} from '../types';

const now = new Date();

export const calculatePriorityScore = (issue: Issue): number => {
    const created = new Date(issue.createdAt);
    const daysSinceCreated = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
    return issue.severity * 10 + (daysSinceCreated * -1) + issue.rank;
};

export const sortIssues = (issues: Issue[]): Issue[] => {
    return [...issues].sort((a, b) => {
        const scoreA = calculatePriorityScore(a);
        const scoreB = calculatePriorityScore(b);
        if (scoreA !== scoreB) return scoreB - scoreA;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
};

export const filterIssues = (issues: Issue[], searchQuery: string, filterAssignee: string | null, filterSeverity: number | null): Issue[] => {
    return issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            issue.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesAssignee = !filterAssignee || issue.assignee === filterAssignee;
        const matchesSeverity = filterSeverity === null || issue.severity === filterSeverity;
        return matchesSearch && matchesAssignee && matchesSeverity;
    });
};