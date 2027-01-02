/* Starts every small script. Each one does nothing if its part is not on the page. */
import { nav } from './nav';
import { motion } from './motion';
import { smooth } from './smooth';
import { reviews } from './reviews';
import { filters } from './filters';
import { lightbox } from './lightbox';
import { forms } from './forms';
import { extras } from './extras';
import { consent } from './consent';
[nav, motion, smooth, reviews, filters, lightbox, forms, extras, consent].forEach((start) => start());
