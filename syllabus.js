import { courseProfiles } from './course-profiles.js';

export function getSyllabus(course) {
  const profile = courseProfiles[course.name];
  if (profile?.modules?.length) return profile.modules;
  throw new Error(`Missing unique syllabus profile for course: ${course.name}`);
}

export function renderSyllabus(course, escapeHtml) {
  return `<div class="syllabus detailed-syllabus">${getSyllabus(course).map((m, i) => `<details open><summary><b>MODULE ${String(i + 1).padStart(2, '0')}</b><span>${escapeHtml(m.title)}</span><span class="syllabus-plus" aria-hidden="true">+</span></summary><div class="module-detail"><p class="module-overview"><b>Module overview</b><br>${escapeHtml(m.overview)}</p><div><h4>Topics covered</h4><ul>${m.topics.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul></div><div class="module-lab"><h4>Hands-on practice</h4><p>${escapeHtml(m.lab)}</p></div><div class="module-outcome"><h4>Learning outcome</h4><p>${escapeHtml(m.outcome)}</p></div></div></details>`).join('')}</div>`;
}
