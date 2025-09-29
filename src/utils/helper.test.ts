import {Issue} from '../types';
import {calculatePriorityScore, filterIssues, sortIssues} from "./helpers";
import '@testing-library/jest-dom';

const baseIssue: Issue = {
    id: '1',
    title: 'Fix bug',
    status: 'backlog',
    priority: 'medium',
    severity: 2,
    createdAt: '2025-09-24T18:19:00+05:00',
    assignee: 'alice',
    tags: ['bug', 'frontend'],
    rank: 1,
};

describe('calculatePriorityScore', () => {
    it('should calculate score correctly', () => {
        const score = calculatePriorityScore(baseIssue);
        expect(score).toBe(19);
    });

    it('should give higher score for newer issues', () => {
        const olderIssue = {...baseIssue, createdAt: '2025-09-20T18:19:00+05:00'};
        const newerIssue = {...baseIssue, createdAt: '2025-09-25T18:19:00+05:00'};
        expect(calculatePriorityScore(newerIssue)).toBeGreaterThan(
            calculatePriorityScore(olderIssue)
        );
    });
});

describe('sortIssues', () => {
    it('should sort issues by score descending', () => {
        const issues: Issue[] = [
            {...baseIssue, id: 'a', severity: 1, rank: 1},
            {...baseIssue, id: 'b', severity: 3, rank: 1},
        ];
        const sorted = sortIssues(issues);
        expect(sorted[0].id).toBe('b'); // higher severity → higher score
    });

    it('should break ties with createdAt (newer first)', () => {
        const issues: Issue[] = [
            {...baseIssue, id: 'a', createdAt: '2025-09-23T18:19:00+05:00'},
            {...baseIssue, id: 'b', createdAt: '2025-09-25T18:19:00+05:00'},
        ];
        const sorted = sortIssues(issues);
        expect(sorted[0].id).toBe('b');
    });
});

describe('filterIssues', () => {
    const issues: Issue[] = [
        {...baseIssue, id: '1', title: 'Fix login bug', assignee: 'alice', severity: 2, tags: ['auth']},
        {...baseIssue, id: '2', title: 'Add feature', assignee: 'bob', severity: 3, tags: ['feature']},
    ];

    it('should filter by search query in title', () => {
        const result = filterIssues(issues, 'login', null, null);
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe('1');
    });

    it('should filter by search query in tags', () => {
        const result = filterIssues(issues, 'feature', null, null);
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe('2');
    });

    it('should filter by assignee', () => {
        const result = filterIssues(issues, '', 'alice', null);
        expect(result).toHaveLength(1);
        expect(result[0].assignee).toBe('alice');
    });

    it('should filter by severity', () => {
        const result = filterIssues(issues, '', null, 3);
        expect(result).toHaveLength(1);
        expect(result[0].severity).toBe(3);
    });

    it('should apply combined filters', () => {
        const result = filterIssues(issues, 'fix', 'alice', 2);
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe('1');
    });
});
