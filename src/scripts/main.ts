/* Starts every small script. Each one does nothing if its part is not on the page. */
import { nav } from './nav';
import { motion } from './motion';
import { reviews } from './reviews';
import { filters } from './filters';
import { lightbox } from './lightbox';
import { forms } from './forms';
import { extras } from './extras';
[nav, motion, reviews, filters, lightbox, forms, extras].forEach((start) => start());
