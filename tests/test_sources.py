# -*- coding: utf-8 -*-
import os
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))

import validate as V  # noqa: E402
import mb_xpath  # noqa: E402


class RepoTest(unittest.TestCase):
    def test_repository_is_consistent(self):
        self.assertEqual(V.validate(ROOT), [])

    def test_xpath_class_predicate(self):
        f = mb_xpath.parse_field("//div[contains(concat(' ', normalize-space(@class), ' '), ' newbox ')]//li")
        self.assertEqual(f["s"], "div.newbox li")

    def test_xpath_regex_suffix(self):
        f = mb_xpath.parse_field("div/h2/a/@href&www.(.*?)$#1")
        self.assertEqual((f["s"], f["a"], f["r"], f["g"]), ("div h2 a", "href", "www.(.*?)$", 1))

    def test_xpath_union_and_filters(self):
        f = mb_xpath.parse_field("//div[contains(@class,'comic-cover')][@data-original][a[@href]]")
        self.assertEqual(f["s"], "div.comic-cover[data-original]")
        self.assertEqual(f["f"], [{"h": "a[href]"}])
        f = mb_xpath.parse_field(
            "(.//img/@data-lazy-src[normalize-space(.)!=''] | .//img/@data-src | .//img/@src)"
        )
        self.assertEqual(f["a"], "data-lazy-src")
        self.assertEqual(f["as"], ["data-lazy-src", "data-src", "src"])

    def test_xpath_class_or(self):
        f = mb_xpath.parse_field(
            "//*[(contains(concat(' ',normalize-space(@class),' '),' listupd ') or "
            "contains(concat(' ',normalize-space(@class),' '),' listo '))]//*[contains(concat(' ',normalize-space(@class),' '),' bsx ')]"
        )
        self.assertEqual(f["s"], "*.listupd *.bsx,*.listo *.bsx")

    def test_runtime_js_has_install(self):
        js = open(os.path.join(ROOT, "tools", "venera_runtime.js"), encoding="utf-8").read()
        self.assertIn("function mbInstall(src)", js)
        self.assertNotIn("extends ComicSource", js)

    def test_no_novel(self):
        self.assertFalse(os.path.isdir(os.path.join(ROOT, "novel")))


if __name__ == "__main__":
    unittest.main()
