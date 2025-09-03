import React from 'react';
import { Flex, Heading, Text } from '@chakra-ui/react';
import { BellIcon, SettingsIcon } from '@chakra-ui/icons';

interface Props {
  appName: string;
}

export default function Header({ appName }: Props) {
  return (
    <Flex
      alignItems="center"
      justifyContent="space-between"
      position="fixed"
      top="0"
      left="0"
      width="100%"
      height="60px"
      paddingX="20px"
      backgroundColor="#ffffff"
      borderBottom="1px solid #e9ecef"
    >
      <a href="/survey">
        <Heading
          as="h1"
          fontSize="22px"
          fontWeight="700"
          color="#208df9"
        >
          Management
        </Heading>
      </a>

      <Flex columnGap="18px">
        <a href="/survey">
          <Text
            fontWeight="900"
            color={appName === 'survey' ? '#208df9' : '#8c95a1'}
          >
            설문
          </Text>
        </a>
        <a href="/management">
          <Text
            fontWeight="900"
            color={appName === 'management' ? '#208df9' : '#8c95a1'}
          >
            관리
          </Text>
        </a>
      </Flex>
      
      <Flex
        columnGap="18px"
        alignItems="center"
      >
        <BellIcon
          boxSize="22px"
          color="#8c95a1"
        />
        <SettingsIcon
          boxSize="20px"
          color="#8c95a1"
        />
      </Flex>
    </Flex>
  );
}
