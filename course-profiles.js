import { azureDeCourses } from './courses/azure-de.js';
import { fabricDeCourses } from './courses/fabric-de.js';
import { bigDataCourses } from './courses/big-data.js';
import { coreDeCourses } from './courses/core-de.js';

export const courseProfiles = {
  ...azureDeCourses,
  ...fabricDeCourses,
  ...bigDataCourses,
  ...coreDeCourses
};
