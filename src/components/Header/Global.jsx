import React from "react";
import { Globe } from "lucide-react";
import Button from '../commonfile/Button';
const Global = () => {
  return (
    <>
         <Button variant="ghost" size="sm" className="rounded-full relative">
            <Globe className="w-4 h-4" />
          </Button>

    </>
  );
};

export default Global;
