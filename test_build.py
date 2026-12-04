import unittest
from build import build


class TeamSeasons(unittest.TestCase):
    def test_aliases_byes_champion_and_incomplete_year(self):
        def game(year, kind, home, away, a, b):
            return dict(season=str(year),game_type=kind,home_team=home,away_team=away,home_score=a,away_score=b,gameday="2000-09-01")
        rows=[game(2000,"REG","OAK","STL","0","0"),game(2000,"DIV","OAK","STL","0","7"),game(2000,"SB","STL","XXX","14","0"),game(2001,"REG","OAK","STL","7","0")]
        teams={r["team"]:r for r in build(rows)}
        self.assertEqual(set(teams),{"LA","LV"})
        self.assertEqual((teams["LV"]["t"],teams["LV"]["stage"]),(1,2))
        self.assertEqual(teams["LV"]["exit"][1:],["LA",0,7])
        self.assertEqual(teams["LA"]["stage"],5)


if __name__ == "__main__":
    unittest.main()
