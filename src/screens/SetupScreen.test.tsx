import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { he } from '../copy/he';
import { CATEGORY_IDS } from '../data/categories';
import type { SetupState } from '../game/setupReducer';
import { SetupScreen } from './SetupScreen';

const noop = () => {};

function renderSetup(setup: Pick<SetupState, 'categoryIds' | 'customWords'>) {
  render(
    <SetupScreen
      setup={{ players: [], impostorCount: 1, ...setup }}
      startCheck={{ ok: false, reason: 'players' }}
      storageAvailable
      onOpenPlayers={noop}
      onOpenCategories={noop}
      onOpenCustomWords={noop}
      onOpenHowTo={noop}
      onImpostorCountChange={noop}
      onStart={noop}
    />,
  );
}

const customWords = [{ id: 'c1', word: 'הסלון של סבתא', hints: ['ספה'] }];
const builtIn = CATEGORY_IDS.length;

describe('SetupScreen category counter', () => {
  it('counts only the built-in categories while there are no custom words', () => {
    renderSetup({ categoryIds: [...CATEGORY_IDS], customWords: [] });
    expect(screen.getByText(he.setup.categoriesSelected(builtIn, builtIn))).toBeInTheDocument();
  });

  it('counts the players’ own words in the total, so everything selected reads as all of them', () => {
    renderSetup({ categoryIds: ['custom', ...CATEGORY_IDS], customWords });
    expect(screen.getByText(he.setup.categoriesSelected(builtIn + 1, builtIn + 1))).toBeInTheDocument();
  });

  it('keeps the extra category in the total when it is available but not selected', () => {
    renderSetup({ categoryIds: [...CATEGORY_IDS], customWords });
    expect(screen.getByText(he.setup.categoriesSelected(builtIn, builtIn + 1))).toBeInTheDocument();
  });
});
