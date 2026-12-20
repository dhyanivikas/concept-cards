# Add learning content

The parent maintains source in GitHub. A merge to `main` runs validation and publishes the website. Children can propose pull requests later. This release includes only Algebra 2 for Adrit; Kavya has no assigned course yet.

## Add problems to an existing course

1. Edit `src/content/algebra2/problems.ts` for Algebra 2. Keep existing `id`, `localId`, `courseId` and concept associations unchanged.
2. Give a new problem an unused, permanent local ID. Use `problemId(courseId, localId)` from `src/identity.ts` to form its global ID. Do not recycle a retired ID.
3. Set `courseId`, internal `skill`, and `section` to identifiers in that course’s manifest. Add topic metadata if needed.
4. Update `problemCount` in the course manifest to the complete bank size. Every published section needs at least five distinct problems; the bank can contain many more than eight.
5. Run `npm test`, `npm run check:content` and `npm run build`. Review the math and explanations yourself; syntax checks cannot establish mathematical correctness.

Keep each prompt very simple and focused on using a concept. Hints stay optional; answer and explanation give the key step. Topic labels appear only after revealing the answer. Avoid clues in the question’s displayed wording. Diagrams can accompany the front (`graphOnFront: true`) or the answer. Use paired dollar delimiters for KaTeX math.

## Add a section

Add a unique section ID, title, description, color and estimated minutes to the course manifest’s `sections`. Colors are `sage`, `blue`, `peach` or `lavender`. Optional artwork is `functions`, `equations`, `inequalities` or `linear`; omit it for generic artwork. Add topic metadata pointing to this section and at least five problems. Section IDs can be `E`, `unit-10`, or another stable identifier; the app does not assume A–D.

## Add a course or subject

1. Create `src/content/<course-folder>/manifest.ts` and `problems.ts`, following Algebra 2 and the `CourseManifest` / `Card` types in `src/types.ts`.
2. Choose a permanent course ID, such as `science-physics`. Use lowercase letters, digits and hyphens, starting with a letter (maximum 64 characters). Titles can change without changing this ID.
3. Set subject ID/title, course title/level, sections, topic metadata and declared problem count in the manifest. Course and subject titles drive the UI.
4. Export the course’s `Card[]` as the default from `problems.ts`. Local problem IDs use letters, digits and hyphens (maximum 80 characters). A local `A1-1` in physics becomes `science-physics__A1-1` through `problemId`.
5. Import only the manifest in `src/curriculum.ts`; register its bank with a literal lazy import:

```ts
{ manifest: physics, load: () => import('./content/physics/problems.ts') }
```

6. Add the course ID to the intended learner’s assignment list. The example name `physics` needs the corresponding manifest import. Run all checks and inspect the published app before relying on the new material.

Existing Algebra 2 retains legacy IDs such as `A1-1`. That compatibility exception preserves recorded history. Do not rename or prefix those existing IDs. New courses always use namespaced IDs. New Algebra 2 IDs outside the legacy pattern are namespaced as well.

## Assign a course

Edit `familyCurriculum.assignments` in `src/curriculum.ts`:

```ts
assignments: {
  adrit: ['math-algebra2'],
  kavya: [],
}
```

A learner with multiple assigned courses gets a selector grouped by subject. A learner with one sees that course directly. An empty list shows the empty library. These assignments organize public content; they do not grant access to another learner’s private history. Firebase enrollment controls that access.

## Progress and publication

- Review records retain the same five-field schema and version-one backup format. No migration is needed for this upgrade.
- Course-specific totals use that course’s permanent problem IDs. The learner’s backup includes every course’s events, including history for a course no longer assigned.
- Removing or reassigning a course does not delete history. Reusing a problem ID for a different concept would misrepresent history, so never do it.
- The problem bank loads when the course opens. Open it online once after a new app release to cache that version for offline use. An unopened course may need a connection.
- New static content needs no additional Firebase collection. Firestore stores review events as learners use the material. Larger histories still need monitoring; content modularity does not remove backend quota or history-listener limits.
- The repository’s security-rule suite accepts both preserved legacy IDs and new namespaced IDs. Keep published rules in sync with source before introducing new courses.

Validation rejects duplicate course IDs, duplicate global problem IDs, unknown assignments, mismatched section/topic references, missing fields, count mismatches and undersized sections. The frozen Algebra 2 identity fixture protects all 84 existing concept associations. Test-only multi-course fixtures verify expansion without publishing unfinished subjects.
