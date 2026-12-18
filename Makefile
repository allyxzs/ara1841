.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1841 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1841 demo
grafico:
	./bin/ara1841 grafico assets/grafico.svg
serve:
	./bin/ara1841 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1841 grafico /tmp/ara1841-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1841-grafico-check.svg
	./bin/ara1841 demo > /dev/null
	./bin/ara1841 estimate exemplo/legs.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
