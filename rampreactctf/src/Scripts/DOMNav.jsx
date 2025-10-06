/**
 * @author David Waidmann
 */

export class DOMNav {
  FLAG_CLASS_NAME = "ramp ref";

  constructor(htmlString) {
    this.htmlString = htmlString;
    this.url = "";
    this.articleNode = "";
    this.rootNode = this.__htmlToDocument(htmlString);
  }

  /**
     * @returns the Root node of the DOM tree
     */
  getRootNode() {
    return this.rootNode;
  }

  /**
     * @description in case we need to additionally traverse the tree
     */
  resetURL() {
    return (this.url = "");
  }

  /**
     * @returns the url constructed from the search
     */
  getURL() {
    return this.url;
  }

  walk(node) {
    for (const child of node.children) {
      if (this.__isValidSection(child)) {
        if (this.__isValidArticle(child)) {
          this.__hasDivElement(child.getElementsByTagName("ARTICLE"));
        }
      } else if (this.__shouldRecurse(child)) {
        this.walk(child);
      }
    }
  }

  __htmlToDocument(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body;
  }

  __isValidSection(child) {
    return child.nodeName === "SECTION";
  }

  __isValidArticle(child) {
    this.articleNode = child.getElementsByTagName("ARTICLE");
    let articleNodeLen = this.articleNode.length;

    for (let i = 0; i < articleNodeLen; i++) {
      for (const child of this.articleNode[i].childNodes) {
        if (child.getAttribute("data-tag").includes("78")) {
          for (const arcChild of child.childNodes) {
            if (arcChild.getAttribute("class") === this.FLAG_CLASS_NAME) {
              this.__appendCharacterToURL(arcChild);
            }
          }
        }
      }
    }
  }

  __appendCharacterToURL(article) {
    this.url += article.getAttribute("value");
  }

  __shouldRecurse(child) {
    const nodeName = child.nodeName;
    const id = child.getAttribute("id") || "";
    const article = child.getAttribute("article") || "";
    const tag = child.getAttribute("tag") || "";
    return (
      (nodeName === "SECTION" && id.startsWith("92")) ||
      (nodeName === "ARTICLE" && article.endsWith("45")) ||
      (nodeName === "DIV" && tag.includes("78"))
    );
  }
}
