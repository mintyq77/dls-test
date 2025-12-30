import { useState } from 'react'
import styled from 'styled-components'
import {
  Button,
  Input,
  InputSelect,
  Typography,
  Tag,
} from '@lifesg/react-design-system'

interface Preschool {
  id: number
  name: string
  address: string
  postalCode: string
  type: string
  availableSlots: number
  phone: string
  operatingHours: string
}

interface SchoolTypeOption {
  label: string
  value: string
}

const schoolTypes: SchoolTypeOption[] = [
  { label: 'All Types', value: 'all' },
  { label: 'Childcare Centre', value: 'childcare' },
  { label: 'Kindergarten', value: 'kindergarten' },
  { label: 'MOE Kindergarten', value: 'moe' },
]

const mockPreschools: Preschool[] = [
  {
    id: 1,
    name: 'Little Stars Childcare',
    address: '123 Orchard Road',
    postalCode: '238858',
    type: 'childcare',
    availableSlots: 5,
    phone: '6234 5678',
    operatingHours: '7:00 AM - 7:00 PM',
  },
  {
    id: 2,
    name: 'Bright Minds Kindergarten',
    address: '456 Bukit Timah Road',
    postalCode: '259756',
    type: 'kindergarten',
    availableSlots: 3,
    phone: '6345 6789',
    operatingHours: '8:00 AM - 5:00 PM',
  },
  {
    id: 3,
    name: 'MOE Kindergarten @ Tampines',
    address: '789 Tampines Avenue 5',
    postalCode: '529653',
    type: 'moe',
    availableSlots: 8,
    phone: '6789 0123',
    operatingHours: '8:00 AM - 5:30 PM',
  },
  {
    id: 4,
    name: 'Happy Kids Learning Centre',
    address: '321 Clementi Road',
    postalCode: '129802',
    type: 'childcare',
    availableSlots: 2,
    phone: '6456 7890',
    operatingHours: '7:30 AM - 7:00 PM',
  },
  {
    id: 5,
    name: 'Sunshine Kindergarten',
    address: '654 Jurong West Street 64',
    postalCode: '648342',
    type: 'kindergarten',
    availableSlots: 6,
    phone: '6567 8901',
    operatingHours: '8:00 AM - 6:00 PM',
  },
  {
    id: 6,
    name: 'MOE Kindergarten @ Punggol',
    address: '987 Punggol Field',
    postalCode: '828649',
    type: 'moe',
    availableSlots: 10,
    phone: '6678 9012',
    operatingHours: '8:00 AM - 5:30 PM',
  },
]

const PageWrapper = styled.div`
  min-height: 100vh;
  background: #f5f5f5;
`

const Header = styled.header`
  background: #1c76d5;
  padding: 24px 0;
`

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`

const Title = styled(Typography.HeadingXL)`
  color: white;
  margin: 0;
`

const Subtitle = styled(Typography.BodyBL)`
  color: white;
  margin-top: 8px;
  opacity: 0.9;
`

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
`

const SearchSection = styled.section`
  background: white;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`

const SearchTitle = styled(Typography.HeadingMD)`
  margin: 0 0 20px 0;
`

const SearchForm = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Label = styled(Typography.BodySM)`
  font-weight: 600;
  margin: 0;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`

const ResultsSection = styled.section`
  margin-top: 24px;
`

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`

const ResultsTitle = styled(Typography.HeadingMD)`
  margin: 0;
`

const ResultsCount = styled(Typography.BodyMD)`
  color: #6b7280;
  margin: 0;
`

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
`

const PreschoolCard = styled.div`
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s ease;
  border: 1px solid #e5e7eb;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
`

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  gap: 12px;
`

const SchoolName = styled(Typography.HeadingSM)`
  margin: 0;
  flex: 1;
`

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
`

const InfoLabel = styled(Typography.BodySM)`
  color: #6b7280;
  min-width: 80px;
  margin: 0;
  font-weight: 600;
`

const InfoValue = styled(Typography.BodySM)`
  color: #1f2937;
  flex: 1;
  margin: 0;
`

const SchoolTypeTagWrapper = styled.div`
  margin-top: 12px;
`

const NoResults = styled.div`
  text-align: center;
  padding: 48px;
  background: white;
  border-radius: 8px;
`

const NoResultsText = styled(Typography.BodyBL)`
  color: #6b7280;
  margin: 0;
`

function App() {
  const [postalCode, setPostalCode] = useState('')
  const [address, setAddress] = useState('')
  const [selectedType, setSelectedType] = useState<SchoolTypeOption | undefined>(schoolTypes[0])
  const [results, setResults] = useState<Preschool[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = () => {
    setHasSearched(true)

    let filtered = [...mockPreschools]

    if (postalCode.trim()) {
      filtered = filtered.filter(school =>
        school.postalCode.includes(postalCode.trim())
      )
    }

    if (address.trim()) {
      filtered = filtered.filter(school =>
        school.address.toLowerCase().includes(address.trim().toLowerCase())
      )
    }

    if (selectedType && selectedType.value !== 'all') {
      filtered = filtered.filter(school => school.type === selectedType.value)
    }

    setResults(filtered)
  }

  const handleClear = () => {
    setPostalCode('')
    setAddress('')
    setSelectedType(schoolTypes[0])
    setResults([])
    setHasSearched(false)
  }

  const getSchoolTypeLabel = (type: string): string => {
    const found = schoolTypes.find(t => t.value === type)
    return found?.label || type
  }

  return (
    <PageWrapper>
      <Header>
        <HeaderContent>
          <Title weight="semibold">Preschool Search Portal</Title>
          <Subtitle>Find available preschool slots in Singapore</Subtitle>
        </HeaderContent>
      </Header>

      <MainContent>
        <SearchSection>
          <SearchTitle weight="semibold">Search for Preschools</SearchTitle>

          <SearchForm>
            <FormGroup>
              <Label weight="semibold">Postal Code</Label>
              <Input
                placeholder="Enter postal code (e.g., 238858)"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                allowClear
                onClear={() => setPostalCode('')}
              />
            </FormGroup>

            <FormGroup>
              <Label weight="semibold">Address</Label>
              <Input
                placeholder="Enter street name or address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                allowClear
                onClear={() => setAddress('')}
              />
            </FormGroup>

            <FormGroup>
              <Label weight="semibold">Type of School</Label>
              <InputSelect
                options={schoolTypes}
                selectedOption={selectedType}
                onSelectOption={(option) => setSelectedType(option)}
                valueExtractor={(option) => option.value}
                listExtractor={(option) => option.label}
                displayValueExtractor={(option) => option.label}
                placeholder="Select school type"
              />
            </FormGroup>
          </SearchForm>

          <ButtonGroup>
            <Button.Default onClick={handleSearch}>
              Search Preschools
            </Button.Default>
            <Button.Default styleType="secondary" onClick={handleClear}>
              Clear
            </Button.Default>
          </ButtonGroup>
        </SearchSection>

        {hasSearched && (
          <ResultsSection>
            <ResultsHeader>
              <ResultsTitle weight="semibold">Search Results</ResultsTitle>
              <ResultsCount>{results.length} preschool(s) found</ResultsCount>
            </ResultsHeader>

            {results.length > 0 ? (
              <ResultsGrid>
                {results.map((school) => (
                  <PreschoolCard key={school.id}>
                    <CardHeader>
                      <SchoolName weight="semibold">{school.name}</SchoolName>
                      <Tag
                        type="solid"
                        colorType={school.availableSlots > 0 ? 'green' : 'red'}
                      >
                        {school.availableSlots} slot{school.availableSlots !== 1 ? 's' : ''} available
                      </Tag>
                    </CardHeader>

                    <CardBody>
                      <InfoRow>
                        <InfoLabel>Address:</InfoLabel>
                        <InfoValue>{school.address}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel>Postal:</InfoLabel>
                        <InfoValue>{school.postalCode}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel>Phone:</InfoLabel>
                        <InfoValue>{school.phone}</InfoValue>
                      </InfoRow>
                      <InfoRow>
                        <InfoLabel>Hours:</InfoLabel>
                        <InfoValue>{school.operatingHours}</InfoValue>
                      </InfoRow>

                      <SchoolTypeTagWrapper>
                        <Tag type="outline" colorType="primary">
                          {getSchoolTypeLabel(school.type)}
                        </Tag>
                      </SchoolTypeTagWrapper>
                    </CardBody>
                  </PreschoolCard>
                ))}
              </ResultsGrid>
            ) : (
              <NoResults>
                <NoResultsText>
                  No preschools found matching your search criteria. Try adjusting your filters.
                </NoResultsText>
              </NoResults>
            )}
          </ResultsSection>
        )}
      </MainContent>
    </PageWrapper>
  )
}

export default App
