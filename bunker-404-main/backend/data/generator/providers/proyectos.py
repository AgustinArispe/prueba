from faker.providers import BaseProvider


class ProjectNameProvider(BaseProvider):
    def project_name(self):
        techs = ['Neural', 'Quantum', 'Smart', 'AI', 'Cloud', 'Bio', 'Cyber']
        nouns = ['Core', 'Vision', 'Grid', 'Link', 'Engine', 'Matrix']
        suffixes = ['X', 'One', 'Pro', '', '360', 'Next']

        return f"{self.random_element(techs)}{self.random_element(nouns)}{self.random_element(suffixes)}"