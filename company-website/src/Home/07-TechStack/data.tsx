export const techStackHeader = {
  badge: "TECHNOLOGY STACK",
  headlineLead: "Built on",
  headlineAccent: "Best-in-Class",
  headlineTail: "Tech",
  subtitle:
    "We leverage modern, scalable, and enterprise-approved technologies to guarantee performance, security, and longevity.",
};

export interface TechLogoItem {
  id: string;
  name: string;
  logoUrl: string;
  accentColor: string;
  shortTag: string;
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const techLogoItems: TechLogoItem[] = [
  {
    id: "react",
    name: "React / React Native",
    logoUrl: `${DEVICON}/react/react-original.svg`,
    accentColor: "#06B6D4",
    shortTag: "Re",
  },
  {
    id: "angular",
    name: "Angular",
    logoUrl: `${DEVICON}/angular/angular-original.svg`,
    accentColor: "#DD0031",
    shortTag: "Ng",
  },
  {
    id: "vue",
    name: "Vue.js",
    logoUrl: `${DEVICON}/vuejs/vuejs-original.svg`,
    accentColor: "#42B883",
    shortTag: "Vue",
  },
  {
    id: "nodejs",
    name: "Node.js",
    logoUrl: `${DEVICON}/nodejs/nodejs-original.svg`,
    accentColor: "#339933",
    shortTag: "JS",
  },
  {
    id: "python",
    name: "Python",
    logoUrl: `${DEVICON}/python/python-original.svg`,
    accentColor: "#3776AB",
    shortTag: "Py",
  },
  {
    id: "java",
    name: "Java / Spring Boot",
    logoUrl: `${DEVICON}/spring/spring-original.svg`,
    accentColor: "#6DB33F",
    shortTag: "Sp",
  },
  {
    id: "aws",
    name: "AWS",
    logoUrl: `${DEVICON}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
    accentColor: "#FF9900",
    shortTag: "AWS",
  },
  {
    id: "azure",
    name: "Azure",
    logoUrl: `${DEVICON}/azure/azure-original.svg`,
    accentColor: "#0078D4",
    shortTag: "Az",
  },
  {
    id: "gcp",
    name: "GCP",
    logoUrl: `${DEVICON}/googlecloud/googlecloud-original.svg`,
    accentColor: "#4285F4",
    shortTag: "GCP",
  },
  {
    id: "docker",
    name: "Docker & K8s",
    logoUrl: `${DEVICON}/docker/docker-original.svg`,
    accentColor: "#2496ED",
    shortTag: "Dk",
  },
  {
    id: "tensorflow",
    name: "TensorFlow / PyTorch",
    logoUrl: `${DEVICON}/tensorflow/tensorflow-original.svg`,
    accentColor: "#FF6F00",
    shortTag: "TF",
  },
  {
    id: "dotnet",
    name: ".NET Core",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/e/ee/.NET_Core_Logo.svg",
    accentColor: "#512BD4",
    shortTag: ".NET",
  },
  {
    id: "sap",
    name: "SAP Integration",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
    accentColor: "#0FAAFF",
    shortTag: "SAP",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    logoUrl: `${DEVICON}/postgresql/postgresql-original.svg`,
    accentColor: "#336791",
    shortTag: "PG",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    logoUrl: `${DEVICON}/mongodb/mongodb-original.svg`,
    accentColor: "#47A248",
    shortTag: "MDB",
  },
  {
    id: "graphql",
    name: "GraphQL",
    logoUrl: `${DEVICON}/graphql/graphql-plain.svg`,
    accentColor: "#E10098",
    shortTag: "GQL",
  },
];
