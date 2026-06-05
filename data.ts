
/**
 * @author Alireza Labbaf
 * @email alirezalf@gmail.com
 * @phone +989196600545
 * @license MIT - All Rights Reserved
 */

import { Term } from './types';
import { termsPart1 } from './data/terms/data_terms_part1';
import { termsPart2 } from './data/terms/data_terms_part2';
import { termsPart3 } from './data/terms/data_terms_part3';
import { termsPart4 } from './data/terms/data_terms_part4';
import { termsPart5 } from './data/terms/data_terms_part5';
import { termsPart6 } from './data/terms/data_terms_part6';
import { termsPart7 } from './data/terms/data_terms_part7';

// Merge all terms into one array
export const terms: Term[] = [
  ...termsPart1,
  ...termsPart2,
  ...termsPart3,
  ...termsPart4,
  ...termsPart5,
  ...termsPart6,
  ...termsPart7
];
