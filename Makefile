.PHONY: test test-java test-leetcode test-cli test-e2e

test: test-java test-leetcode test-cli test-e2e

test-java:
	cd java-fullstack && mvn -q test

test-leetcode:
	cd leetcode && mvn -q test

test-cli:
	cd opensource-cli && node --test test/*.test.js

test-e2e:
	cd e2e-ai && node --test test/*.test.js
