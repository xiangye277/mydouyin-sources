# -*- coding: utf-8 -*-
import os
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))

import validate as V  # noqa: E402


class RepoTest(unittest.TestCase):
    def test_repository_is_consistent(self):
        self.assertEqual(V.validate(ROOT), [])

    def test_xpath_subset(self):
        import mb_xpath
        f = mb_xpath.parse_field("//div[contains(concat(' ', normalize-space(@class), ' '), ' newbox ')]//li")
        self.assertEqual(f["s"], "div.newbox li")
        f = mb_xpath.parse_field("div/h2/a/@href&www.(.*?)$#1")
        self.assertEqual((f["s"], f["a"], f["r"], f["g"]), ("div h2 a", "href", "www.(.*?)$", 1))

    def test_runtime_js_has_install(self):
        js = open(os.path.join(ROOT, "tools", "venera_runtime.js"), encoding="utf-8").read()
        self.assertIn("function mbInstall(src)", js)
        self.assertNotIn("extends ComicSource", js)


if __name__ == "__main__":
    unittest.main()
